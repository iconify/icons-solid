import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bhft65rrh.css';
import '../../css/a/avp4t94gz.css';
import '../../css/n/nq8up6b6v.css';
import '../../css/r/rgspmqbbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bhft65rrh"/><path class="avp4t94gz"/><path class="nq8up6b6v"/><path class="rgspmqbbc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:outdent"} {...others} />);
}

export default Component;
