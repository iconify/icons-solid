import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":32,"height":32};
const content = `<style>.d8m0cdbeg {
  fill: var(--svg-color--d80027, #d80027);
  d: path("M19.4 8.9a10.5 10.5 0 1 0 10.5 10.5A10.5 10.5 0 0 0 19.4 8.9m0 18.4A7.8 7.8 0 0 1 13 14.9l11 11a8.6 8.6 0 0 1-4.6 1.4m6.4-3.3l-11-11a7.96 7.96 0 0 1 11 1.8a7.8 7.8 0 0 1 0 9.2");
}

.ef9_wqb0d {
  fill: var(--svg-color--913e4e, #913e4e);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="ef9_wqb0d"/><path class="d8m0cdbeg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vscode-icons:folder-type-private"} {...others} />);
}

export default Component;
