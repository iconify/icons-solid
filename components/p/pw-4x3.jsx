import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xgq-w777z.css';
import '../../css/u/uwo8okdxr.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="xgq-w777z"/><circle class="uwo8okdxr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pw-4x3"} {...others} />);
}

export default Component;
