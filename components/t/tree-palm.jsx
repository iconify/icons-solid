import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vgjtd2biy.css';
import '../../css/b/b-nbsvbnm.css';
import '../../css/o/ojejvibdw.css';
import '../../css/v/v95sh2bsi.css';
import '../../css/z/zy-o9pbbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vgjtd2biy"/><path class="b-nbsvbnm"/><path class="ojejvibdw"/><path class="v95sh2bsi"/><path class="zy-o9pbbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tree-palm"} {...others} />);
}

export default Component;
