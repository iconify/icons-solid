import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g9ymsib5c.css';
import '../../css/a/a0ocykp5c.css';
import '../../css/a/aqlhghbql.css';
import '../../css/s/sfl9suo5n.css';
import '../../css/m/m4gqnvbgu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="g9ymsib5c"/><path class="a0ocykp5c wm-shine"/><path class="aqlhghbql wm-k"/><path class="sfl9suo5n wm-a"/><path class="m4gqnvbgu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mushroom"} {...others} />);
}

export default Component;
