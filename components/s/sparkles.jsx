import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f3q1swbhi.css';
import '../../css/d/dk_dnqbsx.css';
import '../../css/t/tdq4z6bqp.css';
import '../../css/b/bywokyilp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="f3q1swbhi"/><path class="dk_dnqbsx wm-shine"/><path class="tdq4z6bqp wm-k"/><path class="bywokyilp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sparkles"} {...others} />);
}

export default Component;
