import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gfhkl_ukv.css';
import '../../css/f/fatgg4bdg.css';
import '../../css/k/kwux-3lqf.css';
import '../../css/y/y8zc8bbff.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gfhkl_ukv"/><path class="fatgg4bdg"/><path class="kwux-3lqf"/><path class="y8zc8bbff"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:satellite-dish"} {...others} />);
}

export default Component;
