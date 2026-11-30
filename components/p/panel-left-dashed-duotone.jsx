import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qjnftrbrh.css';
import '../../css/v/vawtuv4qt.css';
import '../../css/c/ckjnewbsv.css';
import '../../css/f/f1bvklbzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="qjnftrbrh"/><path class="vawtuv4qt"/><path class="ckjnewbsv"/><path class="f1bvklbzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panel-left-dashed-duotone"} {...others} />);
}

export default Component;
