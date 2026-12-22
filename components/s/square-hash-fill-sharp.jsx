import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.sbglqqbxg {
  fill: currentColor;
  d: path("M2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1m9.62-12l.361-1.804a1.001 1.001 0 0 0-1.962-.392L9.58 9H8a1 1 0 0 0 0 2h1.18l-.4 2H8a1 1 0 0 0 0 2h.38l-.361 1.804a1.001 1.001 0 0 0 1.962.392L10.42 15h1.96l-.361 1.804a1.001 1.001 0 0 0 1.962.392L14.42 15H16a1 1 0 0 0 0-2h-1.18l.4-2H16a1 1 0 0 0 0-2h-.38l.361-1.804a1.001 1.001 0 0 0-1.962-.392L13.58 9Zm1.56 2l-.4 2h-1.96l.4-2Z");
}
</style><path class="sbglqqbxg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:square-hash-fill-sharp"} {...others} />);
}

export default Component;
