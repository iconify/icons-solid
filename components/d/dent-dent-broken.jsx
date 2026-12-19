import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tf27-6t4f.css';
import '../../css/d/dhizhccyp.css';
import '../../css/i/id97pyp9a.css';
import '../../css/x/x6ciffbos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="tf27-6t4f"/><path class="dhizhccyp"/><path class="id97pyp9a"/><path class="x6ciffbos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dent-dent-broken"} {...others} />);
}

export default Component;
