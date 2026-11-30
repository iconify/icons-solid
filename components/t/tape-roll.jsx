import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t_ibxgbcg.css';
import '../../css/n/nusdwuqty.css';
import '../../css/a/aqe-x37st.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t_ibxgbcg"/><path class="nusdwuqty"/><path class="aqe-x37st"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tape-roll"} {...others} />);
}

export default Component;
