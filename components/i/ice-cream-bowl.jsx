import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j-x4sjb5f.css';
import '../../css/e/ebhsrobpi.css';
import '../../css/x/xe0gymrbf.css';
import '../../css/o/ou785qbjd.css';
import '../../css/m/mlrnwjczr.css';
import '../../css/g/gmh66ic8k.css';
import '../../css/z/zggt1zbnf.css';
import '../../css/d/dvuhw1b2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j-x4sjb5f"/><path class="ebhsrobpi"/><path class="wm-shine xe0gymrbf"/><path class="ou785qbjd wm-k"/><path class="mlrnwjczr wm-a"/><path class="gmh66ic8k"/><path class="zggt1zbnf"/><path class="dvuhw1b2i wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ice-cream-bowl"} {...others} />);
}

export default Component;
