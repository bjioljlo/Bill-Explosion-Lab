# Bill 的 GitHub Actions self-hosted runner（跑在 Docker 容器裡，和電腦本身隔開）
FROM ubuntu:24.04

# runner 版本：https://github.com/actions/runner/releases
ARG RUNNER_VERSION=2.339.0
# Docker 會自動帶入 amd64（一般 Windows/Intel Mac）或 arm64（Apple 晶片 Mac）
ARG TARGETARCH

ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl git jq tar gzip unzip \
 && useradd -m runner \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /home/runner
RUN case "${TARGETARCH:-amd64}" in arm64) arch=arm64 ;; *) arch=x64 ;; esac \
 && curl -fsSL -o runner.tar.gz \
    "https://github.com/actions/runner/releases/download/v${RUNNER_VERSION}/actions-runner-linux-${arch}-${RUNNER_VERSION}.tar.gz" \
 && tar xzf runner.tar.gz && rm runner.tar.gz \
 && ./bin/installdependencies.sh \
 && rm -rf /var/lib/apt/lists/* \
 && chown -R runner:runner /home/runner

COPY --chmod=755 entrypoint.sh /entrypoint.sh
USER runner
ENTRYPOINT ["/entrypoint.sh"]
