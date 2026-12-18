import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/l52lz739f.css';
import '../../css/z/zp2qg4bty.css';
import '../../css/a/a5kia-zsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="l52lz739f"/><path class="zp2qg4bty"/></g><path class="a5kia-zsz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-off-contrast"} {...others} />);
}

export default Component;
