import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w6bl3uf3s.css';
import '../../css/h/h5yttlbry.css';
import '../../css/p/pvvrmlbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w6bl3uf3s"/><path class="h5yttlbry"/><rect class="pvvrmlbcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:bug-stop"} {...others} />);
}

export default Component;
