import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rbpupwbvo.css';
import '../../css/f/fvsa-cvej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><circle class="rbpupwbvo"/><path class="fvsa-cvej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:tree"} {...others} />);
}

export default Component;
