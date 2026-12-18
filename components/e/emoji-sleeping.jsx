import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/z/zx2v03b_w.css';
import '../../css/u/u0gi1gb-f.css';
import '../../css/k/kht-syynj.css';
import '../../css/r/rw5uad2vn.css';
import '../../css/e/elyh9ezqa.css';
import '../../css/r/rz9r8db2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="zx2v03b_w"/><path class="u0gi1gb-f"/><path class="kht-syynj"/><path class="rw5uad2vn"/><path class="elyh9ezqa"/><path class="rz9r8db2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-sleeping"} {...others} />);
}

export default Component;
