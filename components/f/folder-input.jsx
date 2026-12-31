import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cn7qntbzd.css';
import '../../css/p/pv165b9hq.css';
import '../../css/g/gu2j57bfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cn7qntbzd"/><path class="pv165b9hq"/><path class="gu2j57bfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-input"} {...others} />);
}

export default Component;
