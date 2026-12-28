import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v0_lhxy3o.css';
import '../../css/y/yffit0brs.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="v0_lhxy3o"/><path class="yffit0brs"/><path class="b1-ybdbrq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:fr-4x3"} {...others} />);
}

export default Component;
