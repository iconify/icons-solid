import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fidm6mb6k.css';
import '../../css/o/odq5icceq.css';
import '../../css/w/wsunk8bmr.css';
import '../../css/c/cas43aczh.css';
import '../../css/o/oc2izv-sk.css';
import '../../css/i/ik7wafk3w.css';
import '../../css/b/bw1d9rbql.css';
import '../../css/q/qz_yq0bpl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fidm6mb6k"/><path class="odq5icceq"/><path class="wm-shine wsunk8bmr"/><path class="cas43aczh wm-k"/><path class="oc2izv-sk wm-a"/><path class="ik7wafk3w"/><path class="bw1d9rbql"/><path class="qz_yq0bpl wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-open"} {...others} />);
}

export default Component;
