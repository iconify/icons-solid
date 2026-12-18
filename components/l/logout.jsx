import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtam5m1ob.css';
import '../../css/d/dwcqr0xln.css';
import '../../css/z/z6doxxbsx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qtam5m1ob"/><path class="dwcqr0xln"/><path class="z6doxxbsx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:logout"} {...others} />);
}

export default Component;
