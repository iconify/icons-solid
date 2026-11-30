import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/klcc4wbea.css';
import '../../css/e/eht9oe8gy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="klcc4wbea"/><path class="eht9oe8gy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:shuttlecock"} {...others} />);
}

export default Component;
