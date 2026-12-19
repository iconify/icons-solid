import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tcws3kbeu.css';
import '../../css/u/uaz4ezpye.css';
import '../../css/l/lblxk3kne.css';
import '../../css/h/h5carrilg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tcws3kbeu"/><path class="uaz4ezpye"/><path class="lblxk3kne"/><path class="h5carrilg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-twotone"} {...others} />);
}

export default Component;
