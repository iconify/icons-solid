import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kgbuqxk-g.css';
import '../../css/f/fkbkhxb3c.css';
import '../../css/j/j88xo2b1c.css';
import '../../css/u/u28uzpb4f.css';
import '../../css/k/kj5copehe.css';
import '../../css/b/b-c69mbmx.css';
import '../../css/s/spotendje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kgbuqxk-g wm-shadow"/><path class="fkbkhxb3c"/><path class="j88xo2b1c"/><path class="u28uzpb4f"/><path class="kj5copehe"/><path class="b-c69mbmx"/><path class="spotendje wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:jalebi"} {...others} />);
}

export default Component;
