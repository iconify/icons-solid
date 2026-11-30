import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hgas245sp.css';
import '../../css/i/in8tevbnh.css';
import '../../css/m/mzhpalfhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hgas245sp"/><path class="in8tevbnh"/><path class="mzhpalfhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cup-soda"} {...others} />);
}

export default Component;
