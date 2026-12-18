import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/c/c4wrk4btb.css';
import '../../css/n/nco88db1r.css';
import '../../css/n/nz-p0yb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="c4wrk4btb"/><path class="nco88db1r"/></g><path class="nz-p0yb5f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-right-duo-solid"} {...others} />);
}

export default Component;
