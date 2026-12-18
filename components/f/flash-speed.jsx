import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x47gn8i5l.css';
import '../../css/i/ii74xccsj.css';
import '../../css/m/mmj5k0bck.css';
import '../../css/p/p_jk3bb6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x47gn8i5l"/><path class="ii74xccsj"/><path class="mmj5k0bck"/><path class="p_jk3bb6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flash-speed"} {...others} />);
}

export default Component;
