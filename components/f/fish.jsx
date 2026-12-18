import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/z/zczna5b9p.css';
import '../../css/c/cbqlyac2r.css';
import '../../css/b/bxrfhtbqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="zczna5b9p"/><path class="cbqlyac2r"/><path class="bxrfhtbqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fish"} {...others} />);
}

export default Component;
