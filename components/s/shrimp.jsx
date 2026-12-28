import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zmd7h4dgg.css';
import '../../css/d/dp079bskq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zmd7h4dgg"/><path class="dp079bskq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:shrimp"} {...others} />);
}

export default Component;
