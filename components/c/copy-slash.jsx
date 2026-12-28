import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l79we6_4u.css';
import '../../css/j/jwaa3rb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l79we6_4u"/><path class="jwaa3rb0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:copy-slash"} {...others} />);
}

export default Component;
