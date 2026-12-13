import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qea4b1wft.css';
import '../../css/i/ijyp1hsvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qea4b1wft"/><path class="ijyp1hsvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:brand-linux"} {...others} />);
}

export default Component;
