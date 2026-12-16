import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/imixz9b2j.css';
import '../../css/u/uovs-pbck.css';
import '../../css/b/bwhknbb1b.css';
import '../../css/c/csac9jvtl.css';
import '../../css/v/vxuqhab0r.css';
import '../../css/o/oj7urrbel.css';
import '../../css/y/yqmu0-3cy.css';
import '../../css/y/yh1fh_4hy.css';
import '../../css/l/lyfsm0byt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="imixz9b2j"/><path class="uovs-pbck"/><path class="bwhknbb1b wm-shine"/><path class="csac9jvtl wm-k"/><path class="vxuqhab0r wm-a"/><path class="oj7urrbel wm-s"/><path class="yqmu0-3cy"/><path class="yh1fh_4hy"/><path class="lyfsm0byt wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:monitor-check"} {...others} />);
}

export default Component;
