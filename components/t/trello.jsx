import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/f/fio4l_2kh.css';
import '../../css/g/gtanvbbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="finqymbdi"/><path class="fio4l_2kh"/><path class="gtanvbbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trello"} {...others} />);
}

export default Component;
