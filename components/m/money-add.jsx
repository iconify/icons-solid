import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wb77c8bcy.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/s/smrqubc4e.css';
import '../../css/j/jnz6l3b_w.css';
import '../../css/t/tnd3_wlez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wb77c8bcy"/><path class="h7wqe9wcf"/><path class="smrqubc4e"/><path class="jnz6l3b_w"/><path class="tnd3_wlez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-add"} {...others} />);
}

export default Component;
