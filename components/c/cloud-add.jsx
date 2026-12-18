import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/j/jj6y_qbce.css';
import '../../css/z/zv8alsb7h.css';
import '../../css/i/i2klg4bgj.css';
import '../../css/r/re7oe9bft.css';
import '../../css/z/zgg3h5dsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="jj6y_qbce"/><path class="zv8alsb7h"/><path class="i2klg4bgj"/><path class="re7oe9bft"/><path class="zgg3h5dsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-add"} {...others} />);
}

export default Component;
