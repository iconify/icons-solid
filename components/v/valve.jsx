import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpws5cv_a.css';
import '../../css/v/vzg8zibjh.css';
import '../../css/s/s896ohbhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="lpws5cv_a"/><path class="vzg8zibjh"/><line x1="12" x2="12" y1="10.25" y2="13"/><path class="s896ohbhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:valve"} {...others} />);
}

export default Component;
