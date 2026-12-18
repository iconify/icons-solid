import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/usfehm76j.css';
import '../../css/z/z1fqlrb8q.css';
import '../../css/l/ly7xry54r.css';
import '../../css/m/mpayz5dfb.css';
import '../../css/d/d532kixkn.css';
import '../../css/r/r025j1b-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="usfehm76j"/><path class="z1fqlrb8q"/><path class="ly7xry54r"/><path class="mpayz5dfb"/><path class="d532kixkn"/><path class="r025j1b-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:share-2"} {...others} />);
}

export default Component;
