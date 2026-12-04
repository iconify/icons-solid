import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ax-io72nj.css';
import '../../css/j/jadvjqb-a.css';
import '../../css/k/kri9nel6q.css';
import '../../css/e/ej1wfvqmo.css';
import '../../css/k/kthzefq8n.css';
import '../../css/s/sddi4x2nr.css';
import '../../css/x/xdhm2mpnv.css';
import '../../css/l/lm5ul5y5h.css';
import '../../css/h/h95q09vxw.css';

const viewBox = {"width":1000,"height":370.522};
const content = `<path clip-rule="evenodd" class="ax-io72nj"/><path clip-rule="evenodd" class="jadvjqb-a"/><path class="kri9nel6q"/><path clip-rule="evenodd" class="ej1wfvqmo"/><path class="kthzefq8n"/><path clip-rule="evenodd" class="sddi4x2nr"/><path class="xdhm2mpnv"/><path clip-rule="evenodd" class="lm5ul5y5h"/><path class="h95q09vxw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:universal-music-group"} {...others} />);
}

export default Component;
