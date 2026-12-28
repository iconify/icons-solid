import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ucq6g3bbc.css';
import '../../css/c/ck4liwb1f.css';
import '../../css/l/lrsxiacsa.css';

const viewBox = {"width":72.3,"height":54.85};
const content = `<path class="ucq6g3bbc"/><path class="ck4liwb1f"/><path class="lrsxiacsa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:advanced-community"} {...others} />);
}

export default Component;
