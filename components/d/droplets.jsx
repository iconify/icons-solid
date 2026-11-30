import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kml22db6u.css';
import '../../css/m/muk7ht8ah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kml22db6u"/><path class="muk7ht8ah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:droplets"} {...others} />);
}

export default Component;
