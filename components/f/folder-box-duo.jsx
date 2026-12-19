import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/totltjbfc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kbcvvruvb.css';
import '../../css/r/rypsmrbpw.css';
import '../../css/t/t3n57aazz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary totltjbfc"/><g class="dt0cm9dhy primary"><path class="kbcvvruvb"/><path class="rypsmrbpw"/><path class="t3n57aazz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:folder-box-duo"} {...others} />);
}

export default Component;
