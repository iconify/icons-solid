import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/n/nfy4mdtik.css';
import '../../css/z/zn0w2qbzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="nfy4mdtik"/><path class="zn0w2qbzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:question-mark"} {...others} />);
}

export default Component;
