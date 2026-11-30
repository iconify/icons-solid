import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oeeo09b1v.css';
import '../../css/d/dszpaccew.css';
import '../../css/o/o7ndc5b2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oeeo09b1v"/><path class="dszpaccew"/><path class="o7ndc5b2c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wallet-cards"} {...others} />);
}

export default Component;
