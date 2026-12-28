import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/n/n2c2smmsx.css';
import '../../css/r/rhn29xbjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="n2c2smmsx"/><path class="rhn29xbjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wallet"} {...others} />);
}

export default Component;
