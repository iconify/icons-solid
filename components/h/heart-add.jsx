import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nbelesbbi.css';
import '../../css/a/ap9jvhbgy.css';
import '../../css/x/xcbmac9yd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nbelesbbi"/><path class="ap9jvhbgy"/><path class="xcbmac9yd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-add"} {...others} />);
}

export default Component;
