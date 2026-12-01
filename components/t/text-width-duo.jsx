import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e1mwh7xkq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ggs_asblz.css';
import '../../css/p/p7y8-cmci.css';
import '../../css/f/flp5aznwg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e1mwh7xkq secondary"/><g class="dt0cm9dhy primary"><path class="ggs_asblz"/><path class="p7y8-cmci"/><path class="flp5aznwg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:text-width-duo"} {...others} />);
}

export default Component;
