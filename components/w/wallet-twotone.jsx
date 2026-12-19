import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g56tfebny.css';
import '../../css/z/zbymkccfs.css';
import '../../css/r/r-7vfe2by.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g56tfebny"/><path class="zbymkccfs"/><path class="r-7vfe2by"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-twotone"} {...others} />);
}

export default Component;
