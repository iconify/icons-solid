import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/i/i9ikgacwk.css';
import '../../css/b/bvztbsbff.css';
import '../../css/s/spq73x2tw.css';
import '../../css/j/j5gqmgbjw.css';
import '../../css/o/opkd7kbmx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="i9ikgacwk"/><path class="bvztbsbff"/><path class="spq73x2tw"/><path class="j5gqmgbjw"/><path class="opkd7kbmx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pizza"} {...others} />);
}

export default Component;
