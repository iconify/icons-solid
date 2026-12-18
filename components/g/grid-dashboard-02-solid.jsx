import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d70xrgbyu.css';
import '../../css/v/vn-jqvqsi.css';
import '../../css/z/zim5a8bql.css';
import '../../css/e/eb7wzacyq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d70xrgbyu"/><path class="vn-jqvqsi"/><path class="zim5a8bql"/><path class="eb7wzacyq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-02-solid"} {...others} />);
}

export default Component;
