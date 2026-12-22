import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.eu-ckpb7k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 6a3 3 0 0 1 3 3v1.697c.003.395-.115.782-.336 1.11l-3.535 5.302a2 2 0 0 1-1.664.891h-8.93a2 2 0 0 1-1.664-.891l-3.535-5.302A1.96 1.96 0 0 1 2 10.697V9a3 3 0 0 1 3-3Z");
}

.f-8ytsblx {
  d: path("M8 10h8a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="eu-ckpb7k"/><path class="f-8ytsblx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hdmi-bulk"} {...others} />);
}

export default Component;
