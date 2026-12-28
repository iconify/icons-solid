import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tke-irb8m.css';
import '../../css/i/i2c2p3c4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tke-irb8m"/><path class="i2c2p3c4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:forklift"} {...others} />);
}

export default Component;
