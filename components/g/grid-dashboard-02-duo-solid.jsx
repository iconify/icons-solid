import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/m79bzfmuj.css';
import '../../css/b/bxopm3bxo.css';
import '../../css/v/vn-jqvqsi.css';
import '../../css/z/zim5a8bql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="m79bzfmuj"/><path class="bxopm3bxo"/></g><path class="vn-jqvqsi"/><path class="zim5a8bql"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-02-duo-solid"} {...others} />);
}

export default Component;
