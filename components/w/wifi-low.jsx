import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/thb7qklvv.css';
import '../../css/f/fe2vwve2d.css';
import '../../css/x/x6uf8rbtr.css';
import '../../css/o/oof1hgbyq.css';
import '../../css/e/ebataxxgw.css';
import '../../css/v/vixjqfccu.css';
import '../../css/r/rmkwlltsm.css';
import '../../css/f/f1obikbky.css';
import '../../css/g/g5cmosb-n.css';
import '../../css/t/tv24qibye.css';
import '../../css/c/c_em44b0y.css';
import '../../css/f/fp7wwvnmw.css';
import '../../css/z/zkxg8nfyy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="thb7qklvv wm-shadow"/><path class="fe2vwve2d"/><path class="x6uf8rbtr"/><path class="oof1hgbyq"/><path class="ebataxxgw"/><path class="vixjqfccu"/><path class="rmkwlltsm"/><path class="f1obikbky wm-shine"/><path class="g5cmosb-n"/><path class="tv24qibye"/><path class="c_em44b0y"/><path class="fp7wwvnmw"/><path class="wm-shine zkxg8nfyy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:wifi-low"} {...others} />);
}

export default Component;
