import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjnjb8adw.css';
import '../../css/u/uaz4ezpye.css';
import '../../css/l/lblxk3kne.css';
import '../../css/h/h5carrilg.css';
import '../../css/p/p0icuibvk.css';
import '../../css/p/psclaqtgy.css';
import '../../css/f/f27cyyeyq.css';
import '../../css/b/b51ndzbsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjnjb8adw"/><path class="uaz4ezpye"/><path class="lblxk3kne"/><path class="h5carrilg"/><path class="p0icuibvk"/><path class="psclaqtgy"/><path class="f27cyyeyq"/><path class="b51ndzbsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-change-twotone"} {...others} />);
}

export default Component;
