import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":32,"height":32};
const content = `<style>.x9jsvlb1j {
  fill: var(--svg-color--34d59a, #34d59a);
  d: path("M29.77 2v28l-10.75-9.5v9.32H2.22V2zM5.61 26.45h10.04V13.08L26.4 22.6V5.4L5.6 5.37z");
}
</style><path class="x9jsvlb1j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vscode-icons:file-type-neon"} {...others} />);
}

export default Component;
