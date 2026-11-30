import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a8z8h2bbt.css';
import '../../css/y/y3n18krjz.css';
import '../../css/f/f6vb-54jb.css';
import '../../css/o/o3x71ru4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a8z8h2bbt"/><path class="y3n18krjz"/><path class="f6vb-54jb"/><path class="o3x71ru4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-lock"} {...others} />);
}

export default Component;
