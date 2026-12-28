import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/brqy3ac2d.css';
import '../../css/y/y9omcfbum.css';
import '../../css/n/ns950nbwh.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="brqy3ac2d"/><path class="y9omcfbum"/><path class="ns950nbwh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cg-4x3"} {...others} />);
}

export default Component;
