import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/n/nml20g3cj.css';
import '../../css/f/f4st27b1w.css';
import '../../css/q/q6s9lzb4m.css';
import '../../css/a/ago73wetx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="nml20g3cj"/><path class="f4st27b1w"/><path class="q6s9lzb4m"/></g><path class="ago73wetx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:music-beam-note-contrast"} {...others} />);
}

export default Component;
