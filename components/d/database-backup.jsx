import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/b6xp7vlpn.css';
import '../../css/e/ehu8zvbqo.css';
import '../../css/n/nyintbblf.css';
import '../../css/g/gwgws0bvj.css';
import '../../css/a/a2ma57znn.css';
import '../../css/z/zfjpgaban.css';
import '../../css/k/khh58dbyc.css';
import '../../css/s/sq2tyac5m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="b6xp7vlpn"/><path class="ehu8zvbqo"/><path class="nyintbblf"/><path class="gwgws0bvj"/><path class="a2ma57znn"/><path class="zfjpgaban"/><path class="khh58dbyc"/><path class="sq2tyac5m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:database-backup"} {...others} />);
}

export default Component;
