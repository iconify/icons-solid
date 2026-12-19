import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jj-499b3r.css';
import '../../css/j/jr664ob2o.css';
import '../../css/r/rh208ecbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jj-499b3r"/><circle class="jr664ob2o"/><circle class="rh208ecbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:truck-return"} {...others} />);
}

export default Component;
